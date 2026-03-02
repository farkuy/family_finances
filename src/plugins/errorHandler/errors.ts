export class AppError extends Error {
    constructor(
        message: string,
    ) {
        super(message);
    }
}

//404
export class NotFoundError extends AppError {
    constructor(message: string) {
        super(message);
    }
}

//409
export class ConflictError extends AppError {
    constructor(message: string) {
        super(message);
    }
}