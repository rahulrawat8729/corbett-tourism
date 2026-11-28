from django.urls import path
from .views import (
    ResortListAPIView,
    ResortAdminAPIView,
    ResortDetailAPIView,
)

urlpatterns = [
    # Public API
    path('', ResortListAPIView.as_view(), name='resort-list'),

    # Admin APIs
    path('manage/', ResortAdminAPIView.as_view(), name='resort-admin'),
    path('manage/<int:pk>/', ResortDetailAPIView.as_view(), name='resort-detail'),
]
