export class Cleanup {
  static async remove(path: string): Promise<void> {
    try {
      await Bun.file(path).delete();
    } catch (err) {
      console.error(err);
    }
  }
}

export default Cleanup;