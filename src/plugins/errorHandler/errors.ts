export class AppError extends Error {
    constructor(
        message: string,
    ) {
        super(message);
    }
}

export class NotFoundError extends AppError {
    constructor(message: string) {
        super(message);
    }
}

export class ConflictError extends AppError {
    constructor(message: string) {
        super(message);
    }
}