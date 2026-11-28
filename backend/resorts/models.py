from django.db import models


class Resort(models.Model):
    name = models.CharField(max_length=200)
    location = models.CharField(max_length=200)
    description = models.TextField()

    price_per_night = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    max_guests = models.PositiveIntegerField(default=2)

    facilities = models.TextField(
        blank=True,
        help_text="Enter facilities separated by commas"
    )

    image = models.ImageField(
        upload_to="resorts/",
        blank=True,
        null=True
    )

    is_available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
