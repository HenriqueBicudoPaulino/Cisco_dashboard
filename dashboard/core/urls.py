from django.urls import path
from . import views

urlpatterns = [
    path('', views.dashboard),
    path('api/summary/', views.summary_api),
    path('api/production/', views.production_by_hour),
]