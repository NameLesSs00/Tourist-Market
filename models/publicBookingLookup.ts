export type PublicBookingType =
  | "group"
  | "private"
  | "product"
  | "transfer"
  | "real-estate"
  | "tourist-service"
  | "car-rental"
  | "vip-hurghada";

export type PublicBookingFilterCategory =
  | "all"
  | "group"
  | "private"
  | "product"
  | "transfer"
  | "services";

export interface PublicExcursionItemDto {
  excursionId?: string;
  excursionTitle?: string;
  excursionDate?: string;
  adultsCount?: number;
  childrenCount?: number;
  infantsCount?: number;
  vehicleName?: string | null;
  vehicleType?: string | null;
  attractions?: Array<{ name?: string; title?: string; price?: number }>;
  services?: Array<{ name?: string; title?: string; price?: number }>;
  extraServices?: Array<{ name?: string; title?: string; price?: number }>;
  originalPrice?: number;
  originalAmount?: number;
  discountAmount?: number;
  itemTotal?: number;
  finalPrice?: number;
}

export interface PublicExcursionBookingDto {
  bookingReference: string;
  customerName?: string;
  customerPhone?: string;
  phone?: string;
  email?: string | null;
  customerWhatsApp?: string;
  whatsApp?: string;
  hotelName?: string;
  roomNumber?: string;
  bookingStatus?: number | string;
  status?: number | string;
  paymentMethod?: number | string;
  currencyCode?: string;
  originalPrice?: number;
  originalAmountUsd?: number;
  discountAmount?: number;
  discountAmountUsd?: number;
  finalPrice?: number;
  totalAmountUsd?: number;
  pdfUrl?: string | null;
  notes?: string | null;
  createdAt?: string;
  items?: PublicExcursionItemDto[];
}

export interface PublicProductBookingItemDto {
  productId?: string;
  productName?: string;
  title?: string;
  quantity?: number;
  unitPrice?: number;
  totalPrice?: number;
  imageUrl?: string | null;
}

export interface PublicProductBookingDto {
  bookingReference: string;
  customerName?: string;
  name?: string;
  email?: string;
  phoneNumber?: string;
  countryName?: string;
  hotelName?: string;
  hotelArea?: string;
  roomNumber?: string;
  deliveryDate?: string;
  deliveryTime?: string;
  status?: number | string;
  communicationMethod?: number | string;
  paymentMethod?: number | string;
  currencyCode?: string;
  subtotal?: number;
  shippingFee?: number;
  deliveryFee?: number;
  totalAmount?: number;
  finalPrice?: number;
  pdfUrl?: string | null;
  notes?: string | null;
  createdAt?: string;
  items?: PublicProductBookingItemDto[];
}

export interface PublicTransferBookingDto {
  bookingReference: string;
  customerName?: string;
  email?: string;
  phoneNumber?: string;
  countryName?: string;
  fromLocationName?: string;
  toLocationName?: string;
  vehicleTypeName?: string;
  vehicleName?: string;
  tripType?: number | string;
  pickupDate?: string;
  pickupTime?: string;
  returnDate?: string | null;
  returnTime?: string | null;
  flightNumber?: string | null;
  hotelName?: string | null;
  roomNumber?: string | null;
  adults?: number;
  children?: number;
  luggageCount?: number;
  additionalHours?: number;
  status?: number | string;
  bookingStatus?: number | string;
  currencyCode?: string;
  totalPrice?: number;
  finalPrice?: number;
  pdfUrl?: string | null;
  notes?: string | null;
  createdAt?: string;
}

export interface PublicServiceBookingDto {
  bookingReference?: string;
  name?: string;
  country?: string;
  hotel?: string;
  roomNo?: string;
  emailAddress?: string;
  email?: string;
  subServiceTitle?: string;
  bookingType?: number;
  status?: number | string;
  communicationMethod?: number | string;
  date?: string;
  numberOfDays?: number;
  guideLanguage?: number | string;
  timeFrom?: string;
  timeTo?: string;
  flightNumber?: string;
  departureTime?: string;
  noOfPersons?: number;
  destinationTo?: string;
  note?: string | null;
  pdfUrl?: string | null;
  createdAt?: string;
}

export interface PublicBookingLookupResult {
  type: PublicBookingType;
  bookingReference: string;
  status: number | string;
  customerName: string;
  createdAt?: string;
  pdfUrl?: string | null;
  data:
    | PublicExcursionBookingDto
    | PublicProductBookingDto
    | PublicTransferBookingDto
    | PublicServiceBookingDto;
}
