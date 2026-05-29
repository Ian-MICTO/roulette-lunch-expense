export type NotionFormData = {
    'name': string;
    'expenseDescription': string;
    'price': string;
    'tag': string;
    'riceQuantity': string;
    'ricePrice': string;
    'week': string;
}

export interface Food {
    'id': string;
    'name': string;
    'price': string;
    'tag': string;
}

export interface TagOption {
    'id': string;
    'name': string;
}

export interface WeekOption {
    'id': string;
    'name': string;
    'color': string;
}