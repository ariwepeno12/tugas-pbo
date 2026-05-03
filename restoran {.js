class Order {
    constructor(customerName) {
        this.customerName = customerName;
        this.totalPrice = 0;
    }

    addOrder(amount) {
        this.totalPrice += amount;
        console.log(`${this.customerName} menambah pesanan Rp ${amount}`);
    }

    checkTotal() {
        console.log(`Total pesanan ${this.customerName}: Rp ${this.totalPrice}`);
    }
}

class DineInOrder extends Order {
    addOrder(amount) {
        let serviceCharge = 5000;
        super.addOrder(amount + serviceCharge);
        console.log(`(Biaya layanan Rp ${serviceCharge})`);
    }
}

let order1 = new DineInOrder("Ari");

// Tambah pesanan
order1.addOrder(20000);
order1.addOrder(15000);

// Cek total
order1.checkTotal();