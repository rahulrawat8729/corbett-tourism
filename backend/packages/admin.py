from django.contrib import admin
from .models import Package


@admin.register(Package)
class PackageAdmin(admin.ModelAdmin):
    list_display = (
        'name',
        'duration',
        'price_per_person',
        'is_available',
    )

    list_filter = ('is_available', 'duration')

    search_fields = ('name',)
