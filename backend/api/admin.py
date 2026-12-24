
from django.contrib import admin
from .models import (
    Property,
    Favourite,
    Booking,
    Review,
    ContactMessage,
)

admin.site.register(Property)
admin.site.register(Favourite)
admin.site.register(Booking)
admin.site.register(Review)
admin.site.register(ContactMessage)
