
from django.contrib.staticfiles.storage import staticfiles_storage
from rest_framework import serializers
from .models import Package


class PackageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Package
        fields = '__all__'

    def get_image(self, obj):
        if not obj.image:
            return None

        image_url = staticfiles_storage.url(obj.image)

        request = self.context.get('request')

        if request:
            return request.build_absolute_uri(image_url)

        return image_url
