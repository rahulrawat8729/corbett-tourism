
from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAdminUser

from .models import Enquiry
from .serializers import EnquirySerializer, CustomerEnquirySerializer


class EnquiryCreateAPIView(generics.CreateAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = CustomerEnquirySerializer
    permission_classes = [AllowAny]


class EnquiryListAPIView(generics.ListAPIView):
    queryset = Enquiry.objects.all().order_by('-created_at')
    serializer_class = EnquirySerializer
    permission_classes = [IsAdminUser]


class EnquiryDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Enquiry.objects.all()
    serializer_class = EnquirySerializer
    permission_classes = [IsAdminUser]
    http_method_names = ['patch', 'delete', 'options']
