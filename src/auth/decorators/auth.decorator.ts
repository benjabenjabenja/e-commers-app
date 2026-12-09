import { applyDecorators, UseGuards } from "@nestjs/common";
// Decorators
import { RolesProtected } from "./index.js";

// Interface
import { VALID_ROLES } from "../interfaces/index.js";
import { AuthGuard } from "@nestjs/passport";
import { RolesGuard } from "../guards/roles/roles.guard.js";

export function Auth(...roles: VALID_ROLES[]) {

    return applyDecorators(
        RolesProtected(...roles),
        UseGuards(AuthGuard(), RolesGuard)
    )

}