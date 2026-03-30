"""
URL configuration for main project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from kiaranapp import views

urlpatterns = [
    path('admin/', admin.site.urls),
    path('products/', views.get_products),
    path('products/add/', views.add_product),
    path('products/update/<int:pk>/', views.update_product),
    path('products/delete/<int:pk>/', views.delete_product),
    path('orders/', views.get_orders),
    path('orders/place/', views.place_order),
    path('payment/', views.make_payment),
    path('dashboard/', views.dashboard_stats),
    path('register/', views.register),
    path('login/', views.login),
    path('check-auth/', views.check_auth)
    
]
