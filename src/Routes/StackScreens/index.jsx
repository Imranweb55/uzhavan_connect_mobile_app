import { ConnectScreen, LoginScreen, OtpScreen, RegisterScreen } from "../../Screens/Auth";
import SelectTypeScreen from "../../Screens/Auth/TypeScreen";
import CheckoutScreen from "../../Screens/Checkout";
import GoogleMapScreen from "../../Screens/GoogleMap";
import OrderDeatils from "../../Screens/Order";
import { OrderDetailScreen } from "../../Screens/Order/Components";
import PaymentScreen from "../../Screens/Payment";
import { PreviewImage } from "../../Screens/ProductList/Components";
import { DetailScreen } from "../../Screens/Profile/Component";
import SplashScreen from "../../Screens/SplashScreen";
import SuccessScreen from "../../Screens/SuccessScreen";
import BottomTabNav from "../BottomTabNav";
import LedgerScreen from "../../Screens/Ledger"
import LiveTrackingScreen from "../../Screens/LiveTracking";


const StackScreens = [
  { name: 'SplashScreen', component: SplashScreen },
  { name: 'BottomTab', component: BottomTabNav },
  { name: 'ConnectScreen', component: ConnectScreen },
  { name: 'LoginScreen', component: LoginScreen },
  { name: 'RegisterScreen', component: RegisterScreen },
  { name: 'OtpScreen', component: OtpScreen },
  { name: 'SelectTypeScreen', component: SelectTypeScreen },
  { name: 'PreviewImage', component: PreviewImage },
  { name: 'SuccessScreen', component: SuccessScreen },
  { name: 'ProfileDetail', component: DetailScreen },
  { name: 'OrderDeatils', component: OrderDeatils },
  { name: 'OrderDetailScreen', component: OrderDetailScreen },
  { name: 'CheckoutScreen', component: CheckoutScreen },
  { name: 'PaymentScreen', component: PaymentScreen },
  { name: 'GoogleMapScreen', component: GoogleMapScreen },
  { name: 'Ledger', component: LedgerScreen },
  { name: 'LiveTrackingScreen', component: LiveTrackingScreen },
];

export default StackScreens;
