from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAdminUser

from .models import Safari
from .serializers import SafariSerializer


class SafariListAPIView(generics.ListAPIView):
    queryset = Safari.objects.filter(is_available=True)
    serializer_class = SafariSerializer
    permission_classes = [AllowAny]


class SafariAdminAPIView(generics.ListCreateAPIView):
    queryset = Safari.objects.all()
    serializer_class = SafariSerializer
    permission_classes = [IsAdminUser]


class SafariDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Safari.objects.all()
    serializer_class = SafariSerializer
    permission_classes = [IsAdminUser]