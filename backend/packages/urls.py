from django.urls import path
from .views import (
    PackageListAPIView,
    PackageAdminAPIView,
    PackageDetailAPIView,
)

urlpatterns = [
    path('', PackageListAPIView.as_view(), name='package-list'),
    path('manage/', PackageAdminAPIView.as_view(), name='package-admin'),
    path('manage/<int:pk>/', PackageDetailAPIView.as_view(), name='package-detail'),
]