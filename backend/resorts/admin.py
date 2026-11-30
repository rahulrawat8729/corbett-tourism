
from pathlib import Path

from django import forms
from django.conf import settings
from django.contrib import admin
from django.templatetags.static import static
from django.utils.html import format_html

from .models import Resort


class ResortAdminForm(forms.ModelForm):
    image = forms.ChoiceField(
        choices=[],
        required=False,
        label="Select Resort Image"
    )

    class Meta:
        model = Resort
        fields = "__all__"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        image_folder = (
            Path(settings.BASE_DIR)
            / "static"
            / "images"
            / "resorts"
        )

        choices = [("", "---------")]

        if image_folder.exists():
            for image_file in sorted(image_folder.iterdir()):
                if image_file.suffix.lower() in (
                    ".jpg", ".jpeg", ".png", ".webp"
                ):
                    image_path = f"images/resorts/{image_file.name}"
                    choices.append((image_path, image_file.name))

        self.fields["image"].choices = choices


@admin.register(Resort)
class ResortAdmin(admin.ModelAdmin):
    form = ResortAdminForm

    list_display = (
        "name",
        "location",
        "price_per_night",
        "max_guests",
        "is_available",
    )

    list_filter = ("is_available", "location")

    search_fields = ("name", "location")

    readonly_fields = ("image_preview",)

    fields = (
        "name",
        "location",
        "description",
        "price_per_night",
        "max_guests",
        "facilities",
        "image",
        "image_preview",
        "is_available",
    )

    @admin.display(description="Selected Image Preview")
    def image_preview(self, obj):
        if obj and obj.image:
            return format_html(
                '<img src="{}" width="220" '
                'style="border-radius: 8px;" />',
                static(obj.image)
            )

        return "No image selected"
