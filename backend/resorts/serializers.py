from rest_framework import serializers
from .models import Resort


class ResortSerializer(serializers.ModelSerializer):
    class Meta:
        model = Resort
        fields = '__all__'
