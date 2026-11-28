from rest_framework import generics
from rest_framework.permissions import AllowAny, IsAdminUser

from .models import Resort
from .serializers import ResortSerializer


class ResortListAPIView(generics.ListAPIView):
    queryset = Resort.objects.filter(is_available=True)
    serializer_class = ResortSerializer
    permission_classes = [AllowAny]


class ResortAdminAPIView(generics.ListCreateAPIView):
    queryset = Resort.objects.all()
    serializer_class = ResortSerializer
    permission_classes = [IsAdminUser]


class ResortDetailAPIView(generics.RetrieveUpdateDestroyAPIView):
    queryset = Resort.objects.all()
    serializer_class = ResortSerializer
    permission_classes = [IsAdminUser]
