import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Login from "./pages/Login.tsx";
import Register from "./pages/Register.tsx";
import ForgotPassword from "./pages/ForgotPassword.tsx";
import VNeIDLogin from "./pages/VNeIDLogin.tsx";
import DataSubjectRights from "./pages/DataSubjectRights.tsx";
import NotFound from "./pages/NotFound.tsx";
import BuyerDashboard from "./pages/BuyerDashboard.tsx";
import BuyerAnalytics from "./pages/BuyerAnalytics.tsx";
import BuyerNotifications from "./pages/BuyerNotifications.tsx";
import BuyerCatalog from "./pages/BuyerCatalog.tsx";
import BuyerCatalogDetail from "./pages/BuyerCatalogDetail.tsx";
import BuyerCatalogRegister from "./pages/BuyerCatalogRegister.tsx";
import BuyerSubscriptions from "./pages/BuyerSubscriptions.tsx";
import BuyerApiKeys from "./pages/BuyerApiKeys.tsx";
import BuyerApiKeyCreate from "./pages/BuyerApiKeyCreate.tsx";
import BuyerApiKeyDetail from "./pages/BuyerApiKeyDetail.tsx";
import BuyerApiKeyEdit from "./pages/BuyerApiKeyEdit.tsx";
import BuyerSandbox from "./pages/BuyerSandbox.tsx";
import BuyerSandboxMy from "./pages/BuyerSandboxMy.tsx";
import BuyerSandboxDetail from "./pages/BuyerSandboxDetail.tsx";
import BuyerSandboxRegistration from "./pages/BuyerSandboxRegistration.tsx";
import BuyerCart from "./pages/BuyerCart.tsx";
import BuyerDemands from "./pages/BuyerDemands.tsx";
import BuyerRfqDetail from "./pages/BuyerRfqDetail.tsx";
import BuyerRfqCreate from "./pages/BuyerRfqCreate.tsx";
import BuyerRfqEdit from "./pages/BuyerRfqEdit.tsx";
import BuyerOrders from "./pages/BuyerOrders.tsx";
import BuyerOrderDetail from "./pages/BuyerOrderDetail.tsx";
import BuyerAuctions from "./pages/BuyerAuctions.tsx";
import BuyerAuctionDetail from "./pages/BuyerAuctionDetail.tsx";
import BuyerAuctionRegistration from "./pages/BuyerAuctionRegistration.tsx";
import BuyerSubscriptionDetail from "./pages/BuyerSubscriptionDetail.tsx";
import BuyerSubscriptionSettings from "./pages/BuyerSubscriptionSettings.tsx";
import BuyerSubscriptionNew from "./pages/BuyerSubscriptionNew.tsx";
import BuyerWallet from "./pages/BuyerWallet.tsx";
import BuyerPrivacy from "./pages/BuyerPrivacy.tsx";
import BuyerPrivacyDetail from "./pages/BuyerPrivacyDetail.tsx";
import BuyerSupport from "./pages/BuyerSupport.tsx";
import BuyerSupportDetail from "./pages/BuyerSupportDetail.tsx";
import BuyerDocs from "./pages/BuyerDocs.tsx";
import BuyerSettings from "./pages/BuyerSettings.tsx";
import BuyerTransactionHistory from "./pages/BuyerTransactionHistory.tsx";
import BuyerReconciliation from "./pages/BuyerReconciliation.tsx";
import BuyerServiceAgreements from "./pages/BuyerServiceAgreements.tsx";
import BuyerQualityAssessment from "./pages/BuyerQualityAssessment.tsx";
import BuyerFaq from "./pages/BuyerFaq.tsx";
import BuyerViolations from "./pages/BuyerViolations.tsx";
import BuyerProducts from "./pages/BuyerProducts.tsx";
import BuyerProductDetail from "./pages/BuyerProductDetail.tsx";
import BuyerTickets from "./pages/BuyerTickets.tsx";
import BuyerTicketDetail from "./pages/BuyerTicketDetail.tsx";
import BuyerEContracts from "./pages/BuyerEContracts.tsx";
import BuyerEContractDetail from "./pages/BuyerEContractDetail.tsx";
import PublicLanding from "./pages/PublicLanding.tsx";
import PublicCatalog from "./pages/PublicCatalog.tsx";
import PublicCatalogDetail from "./pages/PublicCatalogDetail.tsx";
import PublicNews from "./pages/PublicNews.tsx";
import PublicAuctions from "./pages/PublicAuctions.tsx";
import PublicDemands from "./pages/PublicDemands.tsx";
import PublicFaq from "./pages/PublicFaq.tsx";
import PublicContact from "./pages/PublicContact.tsx";
import { CartProvider } from "./contexts/CartContext.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CartProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/public" element={<PublicLanding />} />
          <Route path="/public/catalog" element={<PublicCatalog />} />
          <Route path="/public/catalog/:id" element={<PublicCatalogDetail />} />
          <Route path="/public/news" element={<PublicNews />} />
          <Route path="/public/auctions" element={<PublicAuctions />} />
          <Route path="/public/demands" element={<PublicDemands />} />
          <Route path="/public/faq" element={<PublicFaq />} />
          <Route path="/public/contact" element={<PublicContact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/vneid-login" element={<VNeIDLogin />} />
          <Route path="/data-subject-rights" element={<DataSubjectRights />} />
          <Route path="/buyer" element={<BuyerDashboard />} />
          <Route path="/buyer/catalog" element={<BuyerCatalog />} />
          <Route path="/buyer/catalog/:id" element={<BuyerCatalogDetail />} />
          <Route path="/buyer/catalog/:id/register" element={<BuyerCatalogRegister />} />
          <Route path="/buyer/subscriptions" element={<BuyerSubscriptions />} />
          <Route path="/buyer/subscriptions/new" element={<BuyerSubscriptionNew />} />
          <Route path="/buyer/subscriptions/:id" element={<BuyerSubscriptionDetail />} />
          <Route path="/buyer/subscriptions/:id/settings" element={<BuyerSubscriptionSettings />} />
          <Route path="/buyer/api-keys" element={<BuyerApiKeys />} />
          <Route path="/buyer/api-keys/create" element={<BuyerApiKeyCreate />} />
          <Route path="/buyer/api-keys/:id" element={<BuyerApiKeyDetail />} />
          <Route path="/buyer/api-keys/:id/edit" element={<BuyerApiKeyEdit />} />
          <Route path="/buyer/sandbox" element={<BuyerSandbox />} />
          <Route path="/buyer/sandbox/my" element={<BuyerSandboxMy />} />
          <Route path="/buyer/sandbox/registration" element={<BuyerSandboxRegistration />} />
          <Route path="/buyer/sandbox/:id" element={<BuyerSandboxDetail />} />
          <Route path="/buyer/cart" element={<BuyerCart />} />
          <Route path="/buyer/rfq" element={<BuyerDemands />} />
          <Route path="/buyer/rfq/create" element={<BuyerRfqCreate />} />
          <Route path="/buyer/rfq/:id" element={<BuyerRfqDetail />} />
          <Route path="/buyer/rfq/:id/edit" element={<BuyerRfqEdit />} />
          <Route path="/buyer/orders" element={<BuyerOrders />} />
          <Route path="/buyer/orders/:id" element={<BuyerOrderDetail />} />
          <Route path="/buyer/auctions" element={<BuyerAuctions />} />
          <Route path="/buyer/auctions/registration" element={<BuyerAuctionRegistration />} />
          <Route path="/buyer/auctions/:id" element={<BuyerAuctionDetail />} />
          <Route path="/buyer/analytics" element={<BuyerAnalytics />} />
          <Route path="/buyer/wallet" element={<BuyerWallet />} />
          <Route path="/buyer/notifications" element={<BuyerNotifications />} />
          <Route path="/buyer/privacy" element={<BuyerPrivacy />} />
          <Route path="/buyer/privacy/:id" element={<BuyerPrivacyDetail />} />
          <Route path="/buyer/support" element={<BuyerSupport />} />
          <Route path="/buyer/support/:id" element={<BuyerSupportDetail />} />
          <Route path="/buyer/docs" element={<BuyerDocs />} />
          <Route path="/buyer/settings" element={<BuyerSettings />} />
          <Route path="/buyer/transactions" element={<BuyerTransactionHistory />} />
          <Route path="/buyer/reconciliation" element={<BuyerReconciliation />} />
          <Route path="/buyer/agreements" element={<BuyerServiceAgreements />} />
          <Route path="/buyer/quality-assessment" element={<BuyerQualityAssessment />} />
          <Route path="/buyer/faq" element={<BuyerFaq />} />
          <Route path="/buyer/violations" element={<BuyerViolations />} />
          <Route path="/buyer/products" element={<BuyerProducts />} />
          <Route path="/buyer/products/:id" element={<BuyerProductDetail />} />
          <Route path="/buyer/tickets" element={<BuyerTickets />} />
          <Route path="/buyer/tickets/:id" element={<BuyerTicketDetail />} />
          <Route path="/buyer/e-contracts" element={<BuyerEContracts />} />
          <Route path="/buyer/e-contracts/:id" element={<BuyerEContractDetail />} />
          <Route path="/buyer/*" element={<BuyerDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      </CartProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
