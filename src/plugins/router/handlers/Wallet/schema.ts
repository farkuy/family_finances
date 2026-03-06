export const walletSchema = {
    body: {
        type: 'object',
        required: ['userId', 'quantity', 'currency'],
        properties: {
            userId: {
                type: 'number',
                minimum: 1
            },
            quantity: {
                type: 'number',
                minimum: 0
            },
            currency: {
                type: 'string',
                enum: ['RUB', 'USD', 'EUR']
            },
        },
        additionalProperties: false
    },
};
