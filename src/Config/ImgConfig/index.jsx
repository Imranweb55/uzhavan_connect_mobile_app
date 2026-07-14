import * as React from "react"
import Svg, { SvgProps, Path } from "react-native-svg"

import { ColorPalatte } from "../../Themes";

// import Logo from "../../Assets/Icons/Logo.svg"; //connect screen logo
import Logo from "../../Assets/Icons/Logo_retailer.svg"
// import SplashLogo from "../../Assets/Images/logo.png"
import SplashLogo from "../../Assets/Images/splashLogo.png"
import Cart from "../../Assets/Images/icon_cart_details.png"
import VegetableImg from "../../Assets/Icons/login_veg_img.svg"
import BackIcon from "../../Assets/Icons/back_button.svg"
import UploadIcon from "../../Assets/Icons/upload_icon.svg"
import CloseIcon from "../../Assets/Icons/close_icon.svg"
import SuccessIcon from "../../Assets/Icons/success_img.svg"
// import EditIcon from "../../Assets/Icons/edit_icon.svg"
// import OtpBg from "../../Assets/Images/otp_bg.jpg"
import OtpBg from "../../Assets/Icons/otpBg.svg"
// import LogoIcon from "../../Assets/Icons/logo_icon.svg" //header logo
import LogoIcon from "../../Assets/Icons/logo_icon_retailer.svg"
import DecrementIcon from "../../Assets/Icons/decrement_icon.svg"
import IncrementIcon from "../../Assets/Icons/increment_icon.svg"
import SearchIcon from "../../Assets/Icons/search_icon.svg"
import RightIcon from "../../Assets/Icons/right_icon.svg"
import ToastIcon from "../../Assets/Icons/toast_logo.svg"
// import UserIcon from "../../Assets/Icons/user_icon.svg"
import OrderIcon from "../../Assets/Icons/order_icon.svg"
import CreditIcon from "../../Assets/Icons/credit_icon.svg"
import SupportIcon from "../../Assets/Icons/support_icon.svg"
import LogoutIcon from "../../Assets/Icons/logout_icon.svg"
import PrimaryRightIcon from "../../Assets/Icons/primary_right.svg"
import DisableDecrementIcon from "../../Assets/Icons/disable_decrement.svg"
import DisableIncrementIcon from "../../Assets/Icons/disable_incerement.svg"
import NoOrder from "../../Assets/Icons/no_order.svg"
import BlackRIght from "../../Assets/Icons/black_right.svg"
import CheckIcon from "../../Assets/Icons/check_icon.svg"
import NoCart from "../../Assets/Icons/no_cart.svg"
import UpIcon from "../../Assets/Icons/up_icon.svg"
import DownIcon from "../../Assets/Icons/down_icon.svg"
import Cash from "../../Assets/Icons/cash.svg"
import NoNotification from "../../Assets/Icons/no_notification.svg"
import NotifyTag from "../../Assets/Icons/notify_tag.svg"
import GoldCoin from "../../Assets/Icons/gold_coin.svg"
import ClearIcon from '../../Assets/Icons/clear_icon.svg'
import OrderDelivered from "../../Assets/Icons/order_delivered.svg"
import OrderOntheway from "../../Assets/Icons/order_ontheway.svg"
import OrderPacked from "../../Assets/Icons/order_packed.svg"
import MapMarker from "../../Assets/Icons/map_marker.svg"
import LocationMarker from "../../Assets/Icons/location_marker.svg"
import NoOrdersFound from "../../Assets/Icons/no_orders.svg"
import NoProducts from "../../Assets/Icons/no_product.svg"
import LoginPng from "../../Assets/Images/login_png.png"
import CardBg from "../../Assets/Images/card_bg.png"
import SplashBg from "../../Assets/Images/splash_bg.png"
import SelectTypeBg from "../../Assets/Images/selectTypeBg.png"
import LedgerIcon from "../../Assets/Icons/ledger.svg"
import NoLedgerIcon from "../../Assets/Icons/noLedger.svg"

// Home Icon
const HomeIcon = ({ color = ColorPalatte.grey_300, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={25}
        height={24}
        fill="none"
        {...props}
    >
        <Path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12.5 18v-3M10.57 2.82 3.64 8.37c-.78.62-1.28 1.93-1.11 2.91l1.33 7.96c.24 1.42 1.6 2.57 3.04 2.57h11.2c1.43 0 2.8-1.16 3.04-2.57l1.33-7.96c.16-.98-.34-2.29-1.11-2.91l-6.93-5.54c-1.07-.86-2.8-.86-3.86-.01Z"
        />
    </Svg>
)

//Notification Icon
const NotificationIcon = ({ color = ColorPalatte.grey_300, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={25}
        height={24}
        fill="none"
        {...props}
    >
        <Path
            stroke={color}
            strokeLinecap="round"
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="M12.52 2.91c-3.31 0-6 2.69-6 6v2.89c0 .61-.26 1.54-.57 2.06L4.8 15.77c-.71 1.18-.22 2.49 1.08 2.93 4.31 1.44 8.96 1.44 13.27 0 1.21-.4 1.74-1.83 1.08-2.93l-1.15-1.91c-.3-.52-.56-1.45-.56-2.06V8.91c0-3.3-2.7-6-6-6Z"
        />
        <Path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="M14.37 3.2a6.754 6.754 0 0 0-3.7 0c.29-.74 1.01-1.26 1.85-1.26.84 0 1.56.52 1.85 1.26Z"
        />
        <Path
            stroke={color}
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="M15.52 19.06c0 1.65-1.35 3-3 3-.82 0-1.58-.34-2.12-.88a3.01 3.01 0 0 1-.88-2.12"
        />
    </Svg>
);

//Cart Icon
const CartIcon = ({ color = ColorPalatte.grey_300, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={25}
        height={24}
        fill="none"
        {...props}
    >
        <Path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="M2.5 2h1.74c1.08 0 1.93.93 1.84 2l-.83 9.96a2.796 2.796 0 0 0 2.79 3.03h10.65c1.44 0 2.7-1.18 2.81-2.61l.54-7.5c.12-1.66-1.14-3.01-2.81-3.01H6.32M16.75 22a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM8.75 22a1.25 1.25 0 1 0 0-2.5 1.25 1.25 0 0 0 0 2.5ZM9.5 8h12"
        />
    </Svg>
)

//Profile Icon
const ProfileIcon = ({ color = ColorPalatte.grey_300, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={25}
        height={24}
        fill="none"
        {...props}
    >
        <Path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M18.64 21.62c-.88.26-1.92.38-3.14.38h-6c-1.22 0-2.26-.12-3.14-.38.22-2.6 2.89-4.65 6.14-4.65 3.25 0 5.92 2.05 6.14 4.65Z"
        />
        <Path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15.5 2h-6c-5 0-7 2-7 7v6c0 3.78 1.14 5.85 3.86 6.62.22-2.6 2.89-4.65 6.14-4.65 3.25 0 5.92 2.05 6.14 4.65 2.72-.77 3.86-2.84 3.86-6.62V9c0-5-2-7-7-7Zm-3 12.17c-1.98 0-3.58-1.61-3.58-3.59C8.92 8.6 10.52 7 12.5 7s3.58 1.6 3.58 3.58-1.6 3.59-3.58 3.59Z"
        />
        <Path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16.08 10.58c0 1.98-1.6 3.59-3.58 3.59s-3.58-1.61-3.58-3.59C8.92 8.6 10.52 7 12.5 7s3.58 1.6 3.58 3.58Z"
        />
    </Svg>
)

//Delete Icon
const DeleteIcon = ({ color = ColorPalatte.errorclr, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={19}
        height={20}
        fill="none"
        {...props}
    >
        <Path
            fill={color}
            d="M7.5 3.25v.25h4v-.25a2 2 0 1 0-4 0Zm-1.25.25v-.25a3.25 3.25 0 0 1 6.5 0v.25h5.625a.625.625 0 1 1 0 1.25h-1.459l-1 11.928A3.625 3.625 0 0 1 12.304 20H6.696a3.625 3.625 0 0 1-3.612-3.322l-1-11.928H.625a.625.625 0 0 1 0-1.25H6.25ZM4.33 16.573a2.375 2.375 0 0 0 2.366 2.177h5.608a2.375 2.375 0 0 0 2.367-2.177l.991-11.823H3.338l.992 11.823Zm3.92-8.448a.625.625 0 0 0-1.25 0v7.25a.625.625 0 0 0 1.25 0v-7.25Zm3.125-.625c.345 0 .625.28.625.625v7.25a.624.624 0 1 1-1.25 0v-7.25c0-.345.28-.625.625-.625Z"
        />
    </Svg>
)

//User Icon
const UserIcon = ({ color = ColorPalatte.primaryClr, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={25}
        fill="none"
        {...props}
    >
        <Path
            stroke={color}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12 12.5a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM20.59 22.5c0-3.87-3.85-7-8.59-7s-8.59 3.13-8.59 7"
        />
    </Svg>
)

//Edit Icon
const EditIcon = ({ color = ColorPalatte.secondaryClr, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={21}
        height={20}
        fill="none"
        {...props}
    >
        <Path
            fill={color}
            d="M3.457 17.448H17.54a.417.417 0 0 0 0-.833H3.457a.417.417 0 0 0 0 .833Zm5.135-3.131c.352-.1.673-.286.933-.542l7.95-7.95a1.458 1.458 0 0 0 0-2.058l-.783-.775a1.492 1.492 0 0 0-2.059 0l-7.95 7.941c-.256.26-.44.581-.533.934l-.617 2.3a.616.616 0 0 0 .159.6.642.642 0 0 0 .441.183l2.459-.633Zm.341-1.134a1.224 1.224 0 0 1-.558.325l-.808.217-.834-.833.217-.809a1.25 1.25 0 0 1 .325-.558l.317-.308 1.658 1.658-.317.308Zm.909-.9-1.659-1.658 5.609-5.608 1.658 1.658-5.608 5.608Zm7.041-7.041-.841.841-1.659-1.658.842-.85a.625.625 0 0 1 .883 0l.775.783a.628.628 0 0 1 0 .884Z"
        />
    </Svg>
)

//Marketing Icon
const MarketingIcon = ({ color = ColorPalatte.secondaryClr, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={16}
        height={17}
        fill="none"
        {...props}
    >
        <Path
            fill="#F37421"
            d="M15.777 8.924a1.39 1.39 0 0 1-.444 1.94 1.389 1.389 0 0 0-.653 1.36 1.39 1.39 0 0 1-1.242 1.556 1.385 1.385 0 0 0-1.178.941 1.39 1.39 0 0 1-1.794.864 1.342 1.342 0 0 0-.476-.084 1.39 1.39 0 0 0-.995.42c-.272.279-.634.419-.995.419-.36 0-.723-.14-.995-.42a1.39 1.39 0 0 0-1.47-.335 1.392 1.392 0 0 1-1.795-.864 1.384 1.384 0 0 0-1.179-.941 1.39 1.39 0 0 1-1.241-1.556 1.389 1.389 0 0 0-.654-1.359 1.39 1.39 0 0 1-.444-1.94c.15-.231.223-.492.223-.756 0-.26-.073-.525-.223-.754a1.387 1.387 0 0 1 .444-1.94 1.39 1.39 0 0 0 .654-1.36A1.39 1.39 0 0 1 2.561 2.56a1.395 1.395 0 0 0 1.18-.94A1.393 1.393 0 0 1 5.533.756 1.39 1.39 0 0 0 7.004.42C7.278.14 7.64 0 8.001 0s.723.14.995.42c.382.391.958.523 1.47.335a1.393 1.393 0 0 1 1.794.864 1.395 1.395 0 0 0 1.179.94 1.39 1.39 0 0 1 1.242 1.557 1.39 1.39 0 0 0 .654 1.36 1.387 1.387 0 0 1 .444 1.94 1.382 1.382 0 0 0-.155 1.183c.036.114.088.223.155.325Z"
        />
        <Path
            fill="#fff"
            d="M12.114 5.091a.866.866 0 0 0-1.224 0L6.568 9.413 4.913 7.757A.866.866 0 0 0 3.69 8.982l2.267 2.267a.863.863 0 0 0 1.225 0l4.933-4.933a.866.866 0 0 0 0-1.225Z"
        />
    </Svg>
)

//Retailer Icon
const RetailerIcon = ({ color = ColorPalatte.secondaryClr, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={16}
        height={16}
        fill="none"
        {...props}
    >
        <Path
            fill="#429539"
            stroke="#fff"
            strokeWidth={0.1}
            d="M.651 14.33H15.35c.055 0 .101.045.101.1v.844c0 .056-.046.101-.101.101H.65a.102.102 0 0 1-.101-.1v-.844c0-.056.046-.1.101-.1Zm11.16-8.7a2.204 2.204 0 0 0 2.258 1.067v7.032H6.36V8.146a.353.353 0 0 0-.353-.352H3.243a.352.352 0 0 0-.351.352v5.583H1.93V6.697A2.204 2.204 0 0 0 4.188 5.63 2.205 2.205 0 0 0 8 5.63a2.205 2.205 0 0 0 3.812 0ZM7.377 12.33h.935l.004-.045a1.91 1.91 0 0 1 3.796 0l.005.045h.936V7.793H7.376v4.538Zm2.838-3.94a.94.94 0 1 1 0 1.881.94.94 0 0 1 0-1.881ZM3.858 4.82a1.605 1.605 0 0 1-3.152 0h3.152Zm3.812 0a1.605 1.605 0 0 1-3.151 0h3.15Zm3.811 0a1.605 1.605 0 0 1-3.15 0h3.15Zm3.813 0a1.605 1.605 0 0 1-3.152 0h3.152ZM13.246.625l.009.001.003.006 1.872 3.59h-3.088L11.095.625h2.151Zm-2.77 0 .947 3.597H8.3V.625h2.176ZM7.7.625v3.597H4.577L5.524.625H7.7Zm-4.946 0h2.151l-.947 3.597H.87L2.742.632l.003-.006.009-.001Z"
        />
    </Svg>
)

const AddIcon = ({ color = ColorPalatte.secondaryClr, ...props }) => (
    <Svg
        xmlns="http://www.w3.org/2000/svg"
        width={20}
        height={20}
        fill="none"
        {...props}
    >
        <Path
            fill="#429539"
            d="M10 1.667a8.333 8.333 0 1 0 0 16.666 8.333 8.333 0 1 0 0-16.666Zm4.166 9.166h-3.333v3.334H9.166v-3.334H5.833V9.167h3.333V5.833h1.667v3.334h3.333v1.666Z"
        />
    </Svg>
)

export {
    Logo,
    Cart,
    VegetableImg,
    BackIcon,
    UploadIcon,
    CloseIcon,
    SuccessIcon,
    EditIcon,
    OtpBg,
    LogoIcon,
    DecrementIcon,
    IncrementIcon,
    SearchIcon,
    RightIcon,
    ToastIcon,
    UserIcon,
    OrderIcon,
    CreditIcon,
    SupportIcon,
    LogoutIcon,
    PrimaryRightIcon,
    DisableDecrementIcon,
    DisableIncrementIcon,
    NoOrder,
    BlackRIght,
    CheckIcon,
    NoCart,
    UpIcon,
    DownIcon,
    Cash,
    NoNotification,
    NotifyTag,
    GoldCoin,
    ClearIcon,
    OrderDelivered,
    OrderOntheway,
    OrderPacked,
    MapMarker,
    LocationMarker,
    NoOrdersFound,
    NoProducts,
    LoginPng,
    CardBg,
    SplashBg,
    SplashLogo,
    SelectTypeBg,
    HomeIcon,
    CartIcon,
    NotificationIcon,
    ProfileIcon,
    DeleteIcon,
    MarketingIcon,
    RetailerIcon,
    AddIcon,
    LedgerIcon,
    NoLedgerIcon
}