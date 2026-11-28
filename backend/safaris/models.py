from django.db import models


class Safari(models.Model):

    SAFARI_TYPES = [
        ('jeep', 'Jeep Safari'),
        ('canter', 'Canter Safari'),
    ]

    name = models.CharField(max_length=200)

    safari_type = models.CharField(
        max_length=20,
        choices=SAFARI_TYPES
    )

    zone = models.CharField(max_length=100)

    description = models.TextField()

    price = models.DecimalField(
        max_digits=10,
        decimal_places=2
    )

    duration = models.CharField(max_length=100)

    image = models.ImageField(
        upload_to="safaris/",
        blank=True,
        null=True
    )

    is_available = models.BooleanField(default=True)

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.zone}"

