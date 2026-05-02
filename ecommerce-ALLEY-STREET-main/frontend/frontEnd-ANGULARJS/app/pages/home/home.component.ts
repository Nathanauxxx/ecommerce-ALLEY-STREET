import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { HomeBanner, HomeCategoryCard, HomeController } from '../../controllers/home.controller';

/**
 * VIEW COMPONENT - Home Page
 * Responsável apenas por exibir dados e capturar eventos
 * Toda lógica é delegada ao HomeController (MVC Pattern)
 */
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  // VIEW DATA
  featuredProducts: Product[] = [];
  categories: HomeCategoryCard[] = [];
  banners: HomeBanner[] = [];
  currentBanner = 0;

  constructor(private homeController: HomeController) { }

  ngOnInit(): void {
    this.loadViewData();
    this.startBannerRotation();
  }

  /**
   * Carrega dados da view através do Controller
   */
  private loadViewData(): void {
    this.featuredProducts = this.homeController.getFeaturedProducts(4);
    this.categories = this.homeController.getCategories();
    this.banners = this.homeController.getBanners();
  }

  /**
   * Inicia rotação automática dos banners
   */
  startBannerRotation(): void {
    setInterval(() => {
      this.currentBanner = this.homeController.getNextBannerIndex(
        this.currentBanner, 
        this.banners.length
      );
    }, 5000);
  }

  /**
   * Handler de evento: Próximo banner
   */
  nextBanner(): void {
    this.currentBanner = this.homeController.getNextBannerIndex(
      this.currentBanner, 
      this.banners.length
    );
  }

  /**
   * Handler de evento: Banner anterior
   */
  prevBanner(): void {
    this.currentBanner = this.homeController.getPreviousBannerIndex(
      this.currentBanner, 
      this.banners.length
    );
  }

  /**
   * Handler de evento: Ver ofertas (OUTLET)
   */
  viewOffers(): void {
    this.homeController.productService.moveTeamShirtsToOutlet();
  }
}
