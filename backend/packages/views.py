from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAdminUser

from .models import Package
from .serializers import PackageSerializer


class PackageListAPIView(generics.ListAPIView):
    queryset = Package.objects.filter(is_available=True)
    serializer_class = PackageSerializer
    permission_classes = [AllowAny]


class PackageAdminAPIView(generics.ListCreateAPIView):
    queryset = Package.objects.all()
    serializer_class = PackageSerializer
    permission_classes = [IsAdminUser]


class PackageDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Package.objects.all()
    serializer_class = PackageSerializer
    permission_classes = [IsAdminUser]