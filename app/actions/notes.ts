"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { addNote, toggleImportance } from "../services/notes";

export const createNoteAction = async (formData: FormData) => {
  const content = formData.get("content") as string;
  const important = formData.get("important") === "on";
  addNote(content, important);
  
  revalidatePath("/notes");
  redirect("/notes");
};

export const toggleImportanceAction = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  toggleImportance(id);

  revalidatePath(`/notes/${id}`);
  revalidatePath("/notes");
}
