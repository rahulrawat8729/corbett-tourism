
from rest_framework import serializers
from .models import Enquiry


class EnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = '__all__'
        read_only_fields = ('created_at',)


class CustomerEnquirySerializer(serializers.ModelSerializer):
    class Meta:
        model = Enquiry
        fields = [
            'id',
            'customer_name',
            'email',
            'phone',
            'enquiry_type',
            'travel_date',
            'number_of_guests',
            'message',
            'created_at',
        ]
        read_only_fields = ('id', 'created_at')
