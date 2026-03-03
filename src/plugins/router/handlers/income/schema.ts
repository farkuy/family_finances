export const incomeSchema = {
    body: {
        type: 'object',
        required: ['userId', 'quantity', 'currency', 'period', 'target', 'flow_direction'],
        properties: {
            userId: {
                type: 'number',
                minimum: 1
            },
            quantity: {
                type: 'number',
                minimum: 1
            },
            currency: {
                type: 'string',
                enum: ['RUB', 'USD', 'EUR']
            },
            period: {
                type: 'string',
                enum: ['monthly', 'multi-month', 'yearly', 'one-time']
            },
            target: {
                type: 'array',
                minItems: 1,
                items: {
                    type: 'string',
                    enum: ['anton', 'lubov']
                }
            },
            flow_direction: {
                type: 'string',
                enum: ['income', 'assets', 'debts']
            }
        },
        additionalProperties: false
    }
};
