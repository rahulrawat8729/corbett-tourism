from django.contrib import admin
from .models import Safari


@admin.register(Safari)
class SafariAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'safari_type',
        'zone',
        'price',
        'duration',
        'is_available',
    )

    list_filter = ('safari_type', 'zone', 'is_available')

    search_fields = ('name', 'zone')
