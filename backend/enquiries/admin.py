from django.contrib import admin
from .models import Enquiry


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = (
        'customer_name',
        'phone',
        'enquiry_type',
        'travel_date',
        'number_of_guests',
        'status',
        'created_at',
    )

    list_filter = (
        'enquiry_type',
        'status',
        'travel_date',
    )

    search_fields = (
        'customer_name',
        'email',
        'phone',
    )

    list_editable = ('status',)