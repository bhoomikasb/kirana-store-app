from django.contrib import admin
from .models import Product, Order, OrderItem, Payment, Message

admin.site.register(Product)
admin.site.register(Order)
admin.site.register(OrderItem)
admin.site.register(Payment)
admin.site.register(Message)