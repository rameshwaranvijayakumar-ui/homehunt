from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Property, Favourite, Booking, Review, ContactMessage


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8)

    class Meta:
        model = User
        fields = ["id", "username", "email", "password", "first_name"]

    def create(self, validated_data):
        return User.objects.create_user(**validated_data)


class ProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "username", "email"]
        read_only_fields = ["id", "username"]


class PropertySerializer(serializers.ModelSerializer):
    owner_name = serializers.CharField(source="owner.username", read_only=True)

    class Meta:
        model = Property
        fields = "__all__"
        read_only_fields = ["owner", "created_at"]


class FavouriteSerializer(serializers.ModelSerializer):
    property_details = PropertySerializer(source="property", read_only=True)

    class Meta:
        model = Favourite
        fields = ["id", "property", "property_details", "created_at"]
        read_only_fields = ["id", "created_at"]


class BookingSerializer(serializers.ModelSerializer):
    property_details = PropertySerializer(source="property", read_only=True)
    user_name = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = Booking
        fields = "__all__"
        read_only_fields = ["user", "status", "created_at"]

    def validate(self, attrs):
        request = self.context.get("request")
        property_obj = attrs.get("property")

        if property_obj and not property_obj.available:
            raise serializers.ValidationError("This property is not available.")

        if request and property_obj and property_obj.owner == request.user:
            raise serializers.ValidationError("You cannot book your own property.")

        return attrs


class BookingStatusSerializer(serializers.ModelSerializer):
    class Meta:
        model = Booking
        fields = ["status"]


class ReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.CharField(source="user.username", read_only=True)

    class Meta:
        model = Review
        fields = "__all__"
        read_only_fields = ["user", "created_at"]

    def validate_rating(self, value):
        if value < 1 or value > 5:
            raise serializers.ValidationError("Rating must be between 1 and 5.")
        return value


class ContactMessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ContactMessage
        fields = "__all__"
        read_only_fields = ["id", "created_at"]
