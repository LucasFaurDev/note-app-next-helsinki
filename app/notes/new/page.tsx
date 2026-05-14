import { createNoteAction } from "@/app/actions/notes";

const NewNote = () => {
  return (
    <div>
      <h2>Create a New Note</h2>
      <form action={createNoteAction}>
        <div>
          <label>Content</label>
          <input type="text" name="content" required />
        </div>
        <div>
          <label>
            <input type="checkbox" name="important" />
            Important
          </label>
        </div>
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default NewNote;
