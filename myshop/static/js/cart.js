// Функционал корзины
class CartManager {
    constructor() {
        this.initEventListeners();
    }

    initEventListeners() {
        // Удаление товара из корзины
        document.querySelectorAll('.remove-from-cart').forEach(button => {
            button.addEventListener('click', (e) => {
                this.removeItem(e.target.closest('tr'));
            });
        });

        // Изменение количества
        document.querySelectorAll('.quantity-input').forEach(input => {
            input.addEventListener('change', (e) => {
                this.updateQuantity(e.target);
            });
        });
    }

    removeItem(row) {
        row.style.opacity = '0.5';
        row.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            row.remove();
            this.updateCartTotal();
            showNotification('Товар удален из корзины', 'danger');
        }, 300);
    }

    updateQuantity(input) {
        const row = input.closest('tr');
        const price = parseFloat(row.querySelector('.item-price').textContent);
        const quantity = parseInt(input.value);
        const totalCell = row.querySelector('.item-total');
        
        totalCell.textContent = (price * quantity).toLocaleString('ru-RU') + ' руб.';
        this.updateCartTotal();
        
        showNotification('Количество обновлено', 'info');
    }

    updateCartTotal() {
        let total = 0;
        document.querySelectorAll('.item-total').forEach(cell => {
            total += parseFloat(cell.textContent.replace(/[^\d.]/g, ''));
        });
        
        document.querySelector('.total-price').textContent = 
            total.toLocaleString('ru-RU') + ' руб.';
    }
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.cart-table')) {
        new CartManager();
    }
});