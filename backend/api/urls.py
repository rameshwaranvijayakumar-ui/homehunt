
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    RegisterView,
    LoginView,
    LogoutView,
    ProfileView,
    PropertyViewSet,
    FavouriteViewSet,
    BookingViewSet,
    ReviewViewSet,
    ContactMessageView,
)

router = DefaultRouter()

router.register("properties", PropertyViewSet, basename="property")
router.register("favourites", FavouriteViewSet, basename="favourite")
router.register("bookings", BookingViewSet, basename="booking")
router.register("reviews", ReviewViewSet, basename="review")

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("profile/", ProfileView.as_view(), name="profile"),
    path("contact/", ContactMessageView.as_view(), name="contact"),
    path("", include(router.urls)),
]
