"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import prisma from "./db";
import { contactSchema } from "./validations";

export type ActionResult = {
    success: boolean;
    error?: string;
    errors?: Record<string, string[]>;
};

export async function getContacts(search?: string) {
    try {
        const contacts = await prisma.contact.findMany({
            where: search
                ? {
                    OR: [
                        { name: { contains: search, mode: "insensitive" } },
                        { phone: { contains: search, mode: "insensitive" } },
                        { email: { contains: search, mode: "insensitive" } },
                    ],
                }
                : undefined,
            orderBy: { createdAt: "desc" },
        });
        return contacts;
    } catch (error) {
        console.error("Failed to fetch contacts:", error);
        return [];
    }
}

export async function getContactById(id: string) {
    try {
        const contact = await prisma.contact.findUnique({
            where: { id },
        });
        return contact;
    } catch (error) {
        console.error("Failed to fetch contact:", error);
        return null;
    }
}

export async function createContact(
    prevState: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const rawData = {
        name: formData.get("name") as string,
        phone: formData.get("phone") as string,
        email: formData.get("email") as string,
    };

    const validatedFields = contactSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        await prisma.contact.create({
            data: {
                name: validatedFields.data.name,
                phone: validatedFields.data.phone,
                email: validatedFields.data.email || null,
            },
        });
    } catch (error) {
        console.error("Failed to create contact:", error);
        return {
            success: false,
            error: "Failed to create contact. Please try again.",
        };
    }

    revalidatePath("/");
    redirect("/");
}

export async function updateContact(
    id: string,
    prevState: ActionResult | null,
    formData: FormData
): Promise<ActionResult> {
    const rawData = {
        name: formData.get("name") as string,
        phone: formData.get("phone") as string,
        email: formData.get("email") as string,
    };

    const validatedFields = contactSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    try {
        await prisma.contact.update({
            where: { id },
            data: {
                name: validatedFields.data.name,
                phone: validatedFields.data.phone,
                email: validatedFields.data.email || null,
            },
        });
    } catch (error) {
        console.error("Failed to update contact:", error);
        return {
            success: false,
            error: "Failed to update contact. Please try again.",
        };
    }

    revalidatePath("/");
    redirect("/");
}

export async function deleteContact(id: string): Promise<ActionResult> {
    try {
        await prisma.contact.delete({
            where: { id },
        });
    } catch (error) {
        console.error("Failed to delete contact:", error);
        return {
            success: false,
            error: "Failed to delete contact. Please try again.",
        };
    }

    revalidatePath("/");
    return { success: true };
}
