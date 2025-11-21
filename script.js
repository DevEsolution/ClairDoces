const products = [
    {
        name: "Bolo de Chocolate com Morango",
        price: 75.50,
        category: "bolos",
        image: "https://img.freepik.com/fotos-gratis/bolo-de-chocolate-com-morangos-frescos-e-chantilly_1340-25299.jpg"
    },
    {
        name: "Torta de Limão com Merengue",
        price: 60.00,
        category: "tortas",
        image: "https://img.freepik.com/fotos-gratis/vista-frontal-deliciosa-torta-de-lima_23-2150875322.jpg"
    },
    {
        name: "Brigadeiro Gourmet (unidade)",
        price: 4.50,
        category: "doces",
        image: "https://img.freepik.com/fotos-gratis/deliciosos-brigadeiros-brasileiros-em-uma-mesa_181624-59690.jpg"
    },
    {
        name: "Bolo de Cenoura com Cobertura",
        price: 55.00,
        category: "bolos",
        image: "https://img.freepik.com/fotos-gratis/delicioso-bolo-de-cenoura-com-calda-de-chocolate-em-um-prato_181624-59664.jpg"
    },
    {
        name: "Torta Holandesa",
        price: 80.00,
        category: "tortas",
        image: "https://img.freepik.com/fotos-gratis/torta-holandesa-tradicional-com-biscoitos-de-chocolate-e-chantilly_181624-59701.jpg"
    },
    {
        name: "Beijinho de Coco (unidade)",
        price: 4.00,
        category: "doces",
        image: "https://img.freepik.com/fotos-gratis/deliciosos-beijinhos-de-coco-em-uma-mesa_181624-59695.jpg"
    },
     {
        name: "Bolo Ninho com Nutella",
        price: 85.00,
        category: "bolos",
        image: "https://img.freepik.com/fotos-gratis/bolo-de-leite-ninho-com-nutella-uma-combinacao-perfeita_181624-59711.jpg"
    },
    {
        name: "Torta de Maçã Clássica",
        price: 65.00,
        category: "tortas",
        image: "https://img.freepik.com/fotos-gratis/torta-de-maca-caseira-com-sorvete-de-baunilha-em-um-prato_181624-59705.jpg"
    },
    {
        name: "Cajuzinho (unidade)",
        price: 4.00,
        category: "doces",
        image: "https://img.freepik.com/fotos-gratis/cajuzinhos-doces-tipicos-brasileiros-em-uma-mesa_181624-59692.jpg"
    }
];

const cart = [];

const deliveryRates = {
    "Centro": 5.00,
    "Zona Sul": 7.00,
    "Zona Norte": 7.00,
    "Zona Leste": 8.00,
    "Zona Oeste": 8.00,
};

function renderProducts(category = 'todos') {
    const menuGrid = document.getElementById("menu-grid");
    menuGrid.innerHTML = "";
    const filteredProducts = category === 'todos' 
        ? products 
        : products.filter(p => p.category === category);

    filteredProducts.forEach(product => {
        const div = document.createElement("div");
        div.className = "menu-item";
        div.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>R$ ${product.price.toFixed(2).replace('.', ',')}</p>
            <button onclick='addToCart(${JSON.stringify(product)})'>Adicionar ao Carrinho</button>
        `;
        menuGrid.appendChild(div);
    });
}

function filterProducts(event, category) {
    // Botão ativo
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    renderProducts(category);
}


function addToCart(product) {
    cart.push(product);
    updateCartCount();
    renderCartItems(); // Re-renderiza o carrinho para mostrar o novo item
    showToast(`${product.name} adicionado ao carrinho!`);
}

function removeFromCart(index) {
    const productName = cart[index].name;
    cart.splice(index, 1);
    updateCartCount();
    renderCartItems();
    showToast(`${productName} removido do carrinho.`, 'error');
}

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");
    cartCount.innerText = cart.length;
}

function toggleCart() {
    const cartModal = document.getElementById("cart-modal");
    cartModal.style.display = cartModal.style.display === "flex" ? "none" : "flex";
    if (cartModal.style.display === "flex") {
        renderCartItems();
    }
}

function renderCartItems() {
    const cartContainer = document.getElementById("cart-items");
    const totalElement = document.getElementById("cart-total");
    const neighborhoodSelect = document.getElementById("delivery-neighborhood");
    cartContainer.innerHTML = "";
    
    if (cart.length === 0) {
        cartContainer.innerHTML = "<p class='empty-cart'>Seu carrinho está vazio.</p>";
        totalElement.innerText = "R$ 0,00";
        if (neighborhoodSelect) neighborhoodSelect.value = "";
        return;
    }

    let total = 0;
    cart.forEach((item, index) => {
        total += item.price;
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `
            <span>${item.name}</span>
            <span>R$ ${item.price.toFixed(2).replace('.', ',')} <i class="fa-solid fa-trash" onclick="removeFromCart(${index})" style="color:red; cursor:pointer; margin-left:10px;"></i></span>
        `;
        cartContainer.appendChild(div);
    });

    const selectedNeighborhood = neighborhoodSelect.value;
    const deliveryRate = deliveryRates[selectedNeighborhood] || 0;

    if (selectedNeighborhood) {
        const deliveryDiv = document.createElement("div");
        deliveryDiv.className = "cart-item";
        deliveryDiv.innerHTML = `
            <span>Taxa de Entrega</span>
            <span>R$ ${deliveryRate.toFixed(2).replace('.',',')}</span>
        `;
        cartContainer.appendChild(deliveryDiv);
    }

    const finalTotal = total + deliveryRate;
    totalElement.innerText = `R$ ${finalTotal.toFixed(2).replace('.',',')}`;
}

function finalizeOrder() {
    const clientName = document.getElementById("client-name").value;
    const clientAddress = document.getElementById("client-address").value;
    const deliveryNeighborhood = document.getElementById("delivery-neighborhood").value;
    const paymentMethod = document.getElementById("payment-method").value;
    
    if (!clientName || !clientAddress || !deliveryNeighborhood) {
        showToast("Por favor, preencha seu nome, endereço e bairro para a entrega.", "error");
        return;
    }

    const deliveryRate = deliveryRates[deliveryNeighborhood];
    const totalWithDelivery = cart.reduce((acc, item) => acc + item.price, 0) + deliveryRate;

    let message = `Olá, Claire! Gostaria de fazer um pedido:\n\n`;
    message += `*Cliente:* ${clientName}\n`;
    message += `*Endereço:* ${clientAddress}, ${deliveryNeighborhood}\n\n`;
    message += `*Itens do Pedido:*
`;
    cart.forEach(item => {
        message += `  - ${item.name} (R$ ${item.price.toFixed(2).replace('.', ',')})\n`;
    });
    message += `\n*Taxa de Entrega:* R$ ${deliveryRate.toFixed(2).replace('.', ',')}\n`;
    message += `*Total do Pedido:* R$ ${totalWithDelivery.toFixed(2).replace('.', ',')}\n`;
    message += `*Forma de Pagamento:* ${paymentMethod}\n`;

    const whatsappNumber = "5511999999999"; // Substitua pelo número real
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    
    showToast("Pedido enviado com sucesso! Redirecionando para o WhatsApp.", "success");

    // Limpar carrinho e campos após o pedido
    cart.length = 0;
    updateCartCount();
    toggleCart(); // Fecha o modal
    document.getElementById("client-name").value = "";
    document.getElementById("client-address").value = "";
    document.getElementById("delivery-neighborhood").value = "";
}

// Função para exibir "toasts" (notificações)
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 3000);
}


// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
     // Adiciona um listener ao seletor de bairro para recalcular o total
    const neighborhoodSelect = document.getElementById("delivery-neighborhood");
    if(neighborhoodSelect) {
        neighborhoodSelect.addEventListener('change', renderCartItems);
    }
});