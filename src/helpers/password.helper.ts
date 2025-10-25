import bcrypt from 'bcrypt';

export abstract class PasswordHashingHelper {
  private static saltRounds = 10;

  public static async hashPassword(pass: string): Promise<string> {
    const hashedPassword = await bcrypt.hash(pass, this.saltRounds);
    return hashedPassword;
  }

  public static async comparePassword(
    pass: string,
    hash: string,
  ): Promise<boolean> {
    return await bcrypt.compare(pass, hash);
  }
}
