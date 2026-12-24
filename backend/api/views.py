
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.db.models import Q
from django.shortcuts import get_object_or_404

from rest_framework import generics, viewsets, status
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import (
    AllowAny,
    IsAuthenticated,
    IsAuthenticatedOrReadOnly,
)
from rest_framework.authtoken.models import Token
from rest_framework.decorators import action

from .models import (
    Property,
    Favourite,
    Booking,
    Review,
    ContactMessage,
)
from .serializers import (
    RegisterSerializer,
    ProfileSerializer,
    PropertySerializer,
    FavouriteSerializer,
    BookingSerializer,
    BookingStatusSerializer,
    ReviewSerializer,
    ContactMessageSerializer,
)
from .permissions import IsOwnerOrReadOnly, IsReviewOwnerOrReadOnly


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]
    User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [AllowAny]


class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(
            username=username,
            password=password
        )

        if user is None:
            return Response(
                {"error": "Invalid username or password"},
                status=status.HTTP_400_BAD_REQUEST
            )

        token, created = Token.objects.get_or_create(user=user)

        return Response({
            "token": token.key,
            "user": {
                "id": user.id,
                "username": user.username,
                "email": user.email,
            }
        })


class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        request.user.auth_token.delete()
        return Response({"message": "Logged out successfully"})


class ProfileView(generics.RetrieveUpdateAPIView):
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self):
        return self.request.user


class PropertyViewSet(viewsets.ModelViewSet):
    queryset = Property.objects.select_related("owner").all()
    serializer_class = PropertySerializer
    permission_classes = [
        IsAuthenticatedOrReadOnly,
        IsOwnerOrReadOnly
    ]

    def get_queryset(self):
        queryset = super().get_queryset()

        search = self.request.query_params.get("search")
        property_type = self.request.query_params.get("type")
        location = self.request.query_params.get("location")
        max_rent = self.request.query_params.get("max_rent")

        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) |
                Q(description__icontains=search) |
                Q(location__icontains=search)
            )

        if property_type:
            queryset = queryset.filter(property_type=property_type)

        if location:
            queryset = queryset.filter(location__icontains=location)

        if max_rent:
            queryset = queryset.filter(rent__lte=max_rent)

        return queryset.order_by("-created_at")

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


class FavouriteViewSet(viewsets.ModelViewSet):
    serializer_class = FavouriteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Favourite.objects.filter(
            user=self.request.user
        ).select_related("property", "user")

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class BookingViewSet(viewsets.ModelViewSet):
    serializer_class = BookingSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Booking.objects.filter(
            Q(user=self.request.user) |
            Q(property__owner=self.request.user)
        ).select_related("user", "property", "property__owner")

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    def update(self, request, *args, **kwargs):
        booking = self.get_object()

        if booking.property.owner != request.user:
            return Response(
                {"error": "Only the property owner can update booking status."},
                status=status.HTTP_403_FORBIDDEN
            )

        serializer = BookingStatusSerializer(
            booking,
            data=request.data,
            partial=True
        )
        serializer.is_valid(raise_exception=True)
        serializer.save()

        return Response(BookingSerializer(booking).data)

    def partial_update(self, request, *args, **kwargs):
        return self.update(request, *args, **kwargs)


class ReviewViewSet(viewsets.ModelViewSet):
    serializer_class = ReviewSerializer
    permission_classes = [IsAuthenticatedOrReadOnly, IsReviewOwnerOrReadOnly]

    def get_queryset(self):
        return Review.objects.filter(
            property_id=self.request.query_params.get("property")
        ) if self.request.query_params.get("property") else Review.objects.all()

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class ContactMessageView(generics.CreateAPIView):
    queryset = ContactMessage.objects.all()
    serializer_class = ContactMessageSerializer
    permission_classes = [AllowAny]

