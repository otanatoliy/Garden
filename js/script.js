// Простая обработка формы
        document.getElementById('discountForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const button = this.querySelector('.discount__button');
            const originalText = button.textContent;
            
            // Показываем загрузку
            button.textContent = 'Sending...';
            button.style.opacity = '0.7';
            button.style.pointerEvents = 'none';
            
            // Имитация отправки
            setTimeout(() => {
                button.textContent = '✓ Success!';
                button.style.background = '#4caf50';
                button.style.color = 'white';
                
                setTimeout(() => {
                    button.textContent = originalText;
                    button.style.opacity = '1';
                    button.style.pointerEvents = 'auto';
                    button.style.background = '';
                    button.style.color = '';
                    this.reset();
                }, 2000);
            }, 1500);
        });