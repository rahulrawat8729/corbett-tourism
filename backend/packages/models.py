from django.db import models


class Package(models.Model):

    name = models.CharField(max_length=200)

    description = models.TextField()

    duration = models.CharField(
        max_length=100,
        help_text="Example: 2 Nights / 3 Days"
    )

    price_per_person = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    inclusions = models.TextField(
        blank=True,
        help_text="Enter included services separated by commas"
    )

    image = models.ImageField(
        upload_to="packages/",
        blank=True,
        null=True
    )

    is_available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name
