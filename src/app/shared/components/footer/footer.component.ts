import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="bg-gray-900 text-gray-400 mt-20">
      <div class="page-container py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div class="flex items-center gap-2 mb-4">
              <img src="assets/images/logo.svg" alt="Smart Shop"
                   class="h-10 w-10 object-contain brightness-0 invert opacity-90">
              <span class="text-lg font-bold text-white">Smart<span class="text-blue-400">Shop</span></span>
            </div>
            <p class="text-sm leading-relaxed">Tu tienda de electrodomésticos con la mejor tecnología y precios.</p>
          </div>
          <div>
            <h4 class="text-white font-semibold mb-3">Productos</h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/products" class="hover:text-white transition-colors">Televisores</a></li>
              <li><a routerLink="/products" class="hover:text-white transition-colors">Refrigeradoras</a></li>
              <li><a routerLink="/products" class="hover:text-white transition-colors">Lavadoras</a></li>
              <li><a routerLink="/products" class="hover:text-white transition-colors">Audio</a></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-semibold mb-3">Soporte</h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/tracking" class="hover:text-white transition-colors">Rastrear Pedido</a></li>
              <li><a routerLink="/orders" class="hover:text-white transition-colors">Mis Pedidos</a></li>
              <li><span class="hover:text-white transition-colors cursor-pointer">Centro de Ayuda</span></li>
              <li><span class="hover:text-white transition-colors cursor-pointer">Devoluciones</span></li>
            </ul>
          </div>
          <div>
            <h4 class="text-white font-semibold mb-3">Contacto</h4>
            <ul class="space-y-2 text-sm">
              <li class="flex items-center gap-2"><mat-icon class="text-sm" style="font-size:16px">email</mat-icon> info&#64;smartshop.com</li>
              <li class="flex items-center gap-2"><mat-icon class="text-sm" style="font-size:16px">phone</mat-icon> +1 (800) 123-4567</li>
              <li class="flex items-center gap-2"><mat-icon class="text-sm" style="font-size:16px">location_on</mat-icon> Disponible en todo el país</li>
            </ul>
          </div>
        </div>
        <div class="border-t border-gray-800 mt-8 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p class="text-sm">© 2024 SmartShop. Todos los derechos reservados.</p>
          <div class="flex items-center gap-3 text-sm">
            <span>Pagos seguros:</span>
            <span class="bg-gray-800 px-2 py-1 rounded text-xs">💳 Visa</span>
            <span class="bg-gray-800 px-2 py-1 rounded text-xs">💳 Mastercard</span>
            <span class="bg-gray-800 px-2 py-1 rounded text-xs">📱 QR</span>
          </div>
        </div>
      </div>
    </footer>
  `
})
export class FooterComponent {}
