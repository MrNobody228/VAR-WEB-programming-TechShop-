from django.shortcuts import render, get_object_or_404
from .models import Product

def catalog(request):
    products = Product.objects.filter(available=True)
    return render(request, 'products/catalog.html', {'products': products})

def product_detail(request, id, slug):
    product = get_object_or_404(Product, id=id, slug=slug, available=True)
    return render(request, 'products/product_detail.html', {'product': product})

    