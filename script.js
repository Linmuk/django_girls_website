        function handleSubmit(e) {
            e.preventDefault();
            const btn = e.target.querySelector('button');
            btn.textContent = '✅ Message Sent!';
            btn.style.background = '#28a745';
            setTimeout(() => {
                btn.textContent = 'Send Message';
                btn.style.background = '';
                e.target.reset();
            }, 3000);
        }

        document.querySelectorAll('.card').forEach(card => {
            card.addEventListener('mouseenter', () => card.style.transform = 'translateY(-10px)');
            card.addEventListener('mouseleave', () => card.style.transform = 'translateY(0)');
        });
    