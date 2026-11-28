from django.urls import path
from .views import (
    SafariListAPIView,
    SafariAdminAPIView,
    SafariDetailAPIView,
)

urlpatterns = [
    path('', SafariListAPIView.as_view(), name='safari-list'),
    path('manage/', SafariAdminAPIView.as_view(), name='safari-admin'),
    path('manage/<int:pk>/', SafariDetailAPIView.as_view(), name='safari-detail'),
]