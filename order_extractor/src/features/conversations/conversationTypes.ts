
export interface Employee {
    id: string;
    username: string;
}

export interface Customer {
    id: string;
    display_name: string;
}

export interface EngagedVisitor {
    id: string;
    display_name: "visitor";
}

export interface Product {
    id: string;
    sku: string;
    title: string;
    quantity: string;
    unit_price: number;
}

export interface GroundTruth {
    outcome: string;
    scenario: string;
    message_count: number;
    customer_nom: string | null;
    customer_prenom: string | null;
    customer_phone: string | null;
    customer_email: string | null;
    customer_address: string | null;
    products: Product[];
    total_amount: number;
}



export interface OrderItem {
    product: Product;
    quantity: number;
    unit_price: number;
}

export interface Order {
    customer: Customer | null;
    customer_nom: string;
    customer_prenom: string;
    customer_phone: string | null;
    customer_email: string | null;
    customer_address: string | null;
    order_item: OrderItem[];
    cancel_reason: string | null;
    total_amount: number;
    discount: number;
    idempotency_key: string;
}


export interface WarningProduct {
    product_mention: string | null;
    product_description: string | null;
    quantity: number;
    product_sku: string | null;
    match_status: "matched" | "ambigous" | "not_found";
    candidates: string[] | null;
}

export interface OrderWarning {
    state: "unprocesses" | "processed";
    customer: Customer | null;
    customer_nom: string;
    customer_prenom: string;
    customer_phone: string | null;
    customer_email: string | null;
    customer_address: string | null;
    items: WarningProduct[];
    discount: number;
    missing_fields: string[];
}


export interface Message {
    id: string;
    sender_type: "visitor" | "employee" | "customer";
    sender_id: string;
    content:string;
}

export interface Notification {
    type: string;
    isReaded: Boolean;
}

export interface Conversation {
    id:string;
    last_processed_message_id:string;
    employee: Employee;
    customer: Customer | null;
    visitor: EngagedVisitor | null;
    messages: Message[];
    is_extracted: Boolean;
    ground_truth: GroundTruth;
    order: Order;
    order_warning: OrderWarning;
    notification: Notification;
}

export interface ConversationSate {
    conversations: Conversation[],
    selectedConvId: string | null;
}