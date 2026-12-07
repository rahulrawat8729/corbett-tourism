
from rest_framework import serializers
from django.contrib.staticfiles.storage import staticfiles_storage

from .models import Resort


class ResortSerializer(serializers.ModelSerializer):
    image = serializers.CharField(
        required=False,
        allow_blank=True
    )

    class Meta:
        model = Resort
        fields = "__all__"

    def to_representation(self, instance):
        data = super().to_representation(instance)

        if not instance.image:
            data["image"] = None
            return data

        image_url = staticfiles_storage.url(instance.image)

        request = self.context.get("request")

        if request:
            image_url = request.build_absolute_uri(image_url)

        data["image"] = image_url

        return data
