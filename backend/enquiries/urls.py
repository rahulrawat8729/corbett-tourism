
from django.urls import path
from .views import (
    EnquiryCreateAPIView,
    EnquiryListAPIView,
    EnquiryDetailAPIView,
)

urlpatterns = [
    path('', EnquiryCreateAPIView.as_view(), name='enquiry-create'),
    path('manage/', EnquiryListAPIView.as_view(), name='enquiry-list'),
    path('manage/<int:pk>/', EnquiryDetailAPIView.as_view(), name='enquiry-detail'),
]
