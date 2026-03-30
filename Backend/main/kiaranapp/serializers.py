from rest_framework import serializers
from .models import Product, Order, OrderItem, Payment, Message,User

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'password', 'role']
# 🛒 Product Serializer
class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        fields = '__all__'


# 🧾 Order Item Serializer
class OrderItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderItem
        fields = '__all__'


# 📦 Order Serializer (Handles Cart → Order logic)
class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = '__all__'

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)

        total_price = 0

        for item in items_data:
            product = item['product']
            quantity = item['quantity']
            price = product.price

            # Create Order Item
            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=quantity,
                price=price
            )

            # Calculate total
            total_price += price * quantity

            # Reduce stock
            product.quantity -= quantity
            product.save()

        # Save total price
        order.total_price = total_price
        order.save()

        # 🔥 Messaging logic
        first_product = items_data[0]['product']
        owner = first_product.owner
        customer = order.customer

        # Message to owner
        Message.objects.create(
            sender=customer,
            receiver=owner,
            message=f"New order received! Order ID: {order.id}"
        )

        # Message to customer
        Message.objects.create(
            sender=owner,
            receiver=customer,
            message=f"Your order {order.id} has been placed successfully!"
        )

        return order


# 💳 Payment Serializer
class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = '__all__'


# 💬 Message Serializer (for future use / API)
class MessageSerializer(serializers.ModelSerializer):
    class Meta:
        model = Message
        fields = '__all__'