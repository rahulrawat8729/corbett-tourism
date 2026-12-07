
from rest_framework import serializers
from django.contrib.staticfiles.storage import staticfiles_storage

from .models import Package


class StaticImageField(serializers.CharField):
    def to_representation(self, value):
        if not value:
            return None

        try:
            image_url = staticfiles_storage.url(value)
        except ValueError:
            return None

        request = self.context.get("request")

        if request:
            return request.build_absolute_uri(image_url)

        return image_url


class PackageSerializer(serializers.ModelSerializer):
    image = StaticImageField(required=False, allow_blank=True)

    class Meta:
        model = Package
        fields = "__all__"
