
from pathlib import Path

from django import forms
from django.conf import settings
from django.contrib import admin
from django.templatetags.static import static
from django.utils.html import format_html

from .models import Package


class PackageAdminForm(forms.ModelForm):
    image = forms.ChoiceField(
        choices=[],
        required=False,
        label="Select Package Image",
    )

    class Meta:
        model = Package
        fields = "__all__"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        image_dir = Path(settings.BASE_DIR) / "static" / "images" / "packages"

        if image_dir.exists():
            images = sorted(
                file for file in image_dir.iterdir()
                if file.suffix.lower() in [".jpg", ".jpeg", ".png", ".webp"]
            )

            self.fields["image"].choices = [
                ("", "---------"),
                *[
                    (f"images/packages/{file.name}", file.name)
                    for file in images
                ],
            ]


@admin.register(Package)
class PackageAdmin(admin.ModelAdmin):
    form = PackageAdminForm

    list_display = (
        "name",
        "duration",
        "price_per_person",
        "is_available",
    )

    list_filter = ("is_available", "duration")

    search_fields = ("name",)

    fields = (
        "name",
        "description",
        "duration",
        "price_per_person",
        "inclusions",
        "image",
        "image_preview",
        "is_available",
    )

    readonly_fields = ("image_preview",)

    def image_preview(self, obj):
        if obj and obj.image:
            return format_html(
                '<img src="{}" width="220" style="border-radius: 8px;" />',
                static(obj.image),
            )

        return "No image selected"

    image_preview.short_description = "Image Preview"
