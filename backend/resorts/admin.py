from django.contrib import admin
from .models import Resort

@admin.register(Resort)
class ResortAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'location',
        'price_per_night',
        'max_guests',
        'is_available',
    )

    list_filter = ('is_available', 'location')

    search_fields = ('name', 'location')
