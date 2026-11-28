from django.db import models


class Enquiry(models.Model):

    ENQUIRY_TYPES = [
        ('resort', 'Resort'),
        ('safari', 'Safari'),
        ('package', 'Package'),
    ]

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('contacted', 'Contacted'),
        ('confirmed', 'Confirmed'),
        ('cancelled', 'Cancelled'),
    ]

    customer_name = models.CharField(max_length=200)

    email = models.EmailField()

    phone = models.CharField(max_length=20)

    enquiry_type = models.CharField(
        max_length=20,
        choices=ENQUIRY_TYPES
    )

    travel_date = models.DateField()

    number_of_guests = models.PositiveIntegerField(default=1)

    message = models.TextField(blank=True)

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.customer_name} - {self.enquiry_type}"
