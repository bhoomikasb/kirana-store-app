from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db.models import Sum, Count
from django.contrib.auth.hashers import make_password, check_password

from .models import Product, User, Order, OrderItem, Payment
from .serializers import ProductSerializer, OrderSerializer, PaymentSerializer


# 🔹 GET all products
@api_view(['GET'])
def get_products(request):
    products = Product.objects.all()
    serializer = ProductSerializer(products, many=True)
    return Response(serializer.data)


# 🔹 ADD product (OWNER ONLY)
@api_view(['POST'])
def add_product(request):
    user_id = request.session.get('user_id')

    if not user_id:
        return Response({"error": "Not logged in"})

    owner = User.objects.get(id=user_id)

    serializer = ProductSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save(owner=owner)
        return Response(serializer.data)

    return Response(serializer.errors)


# 🔹 UPDATE product
@api_view(['PUT'])
def update_product(request, pk):
    user_id = request.session.get('user_id')

    product = Product.objects.get(id=pk)

    if product.owner.id != user_id:
        return Response({"error": "Unauthorized"})

    serializer = ProductSerializer(product, data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors)


# 🔹 DELETE product
@api_view(['DELETE'])
def delete_product(request, pk):
    user_id = request.session.get('user_id')

    product = Product.objects.get(id=pk)

    if product.owner.id != user_id:
        return Response({"error": "Unauthorized"})

    product.delete()
    return Response({"message": "Deleted successfully"})


# 🔹 Place Order
@api_view(['POST'])
def place_order(request):
    serializer = OrderSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response(serializer.data)

    return Response(serializer.errors)


# 🔹 Get Orders
@api_view(['GET'])
def get_orders(request):
    orders = Order.objects.all()
    serializer = OrderSerializer(orders, many=True)
    return Response(serializer.data)


# 🔹 Payment
@api_view(['POST'])
def make_payment(request):
    serializer = PaymentSerializer(data=request.data)
    if serializer.is_valid():
        serializer.save()
        return Response({
            "message": "Payment Successful ✅",
            "data": serializer.data
        })

    return Response(serializer.errors)


# 📊 Dashboard
@api_view(['GET'])
def dashboard_stats(request):

    total_revenue = Order.objects.aggregate(total=Sum('total_price'))['total'] or 0
    total_orders = Order.objects.count()

    fast_selling = (
        OrderItem.objects
        .values('product__name')
        .annotate(total_sold=Count('id'))
        .order_by('-total_sold')[:5]
    )

    low_stock = Product.objects.filter(quantity__lt=10).values('name', 'quantity')

    return Response({
        "total_revenue": total_revenue,
        "total_orders": total_orders,
        "fast_selling_products": list(fast_selling),
        "low_stock_products": list(low_stock),
    })


# 🔐 REGISTER
@api_view(['POST'])
def register(request):
    data = request.data

    if User.objects.filter(username=data['username']).exists():
        return Response({"error": "User already exists"})

    User.objects.create(
        username=data['username'],
        password=make_password(data['password']),
        role=data['role']
    )

    return Response({"message": "Registered successfully"})


# 🔐 LOGIN
@api_view(['POST'])
def login(request):
    data = request.data

    try:
        user = User.objects.get(username=data['username'])
    except User.DoesNotExist:
        return Response({"error": "User not found"})

    if check_password(data['password'], user.password):
        request.session['user_id'] = user.id
        request.session['role'] = user.role

        return Response({
            "message": "Login successful",
            "role": user.role
        })

    return Response({"error": "Invalid password"})


# 🔐 LOGOUT
@api_view(['POST'])
def logout(request):
    request.session.flush()
    return Response({"message": "Logged out"})


# 🔐 CHECK AUTH (🔥 REQUIRED FOR NAVBAR)
@api_view(['GET'])
def check_auth(request):
    user_id = request.session.get('user_id')
    role = request.session.get('role')

    if user_id:
        return Response({
            "authenticated": True,
            "role": role
        })

    return Response({
        "authenticated": False
    })