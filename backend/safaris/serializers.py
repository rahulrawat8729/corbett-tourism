
from rest_framework import serializers
from .models import Safari


class SafariSerializer(serializers.ModelSerializer):
    class Meta:
        model = Safari
        fields = '__all__'
