export class User {
  private _id: string;
  private _username: string;
  private _email: string;
  private _firstName: string;
  private _lastName: string;
  private _role: string;
  private _dateOfBirth: Date;
  private _password: string;
  private _gender: string;
  private _profilePicture: string | null;

  constructor(
    id: string,
    username: string,
    email: string,
    firstName: string,
    lastName: string,
    role: string,
    dateOfBirth: Date,
    password: string,
    gender: string,
    profilePicture?: string
  ) {
    this._id = id;
    this._username = username;
    this._email = email;
    this._firstName = firstName;
    this._lastName = lastName;
    this._role = role;
    this._dateOfBirth = dateOfBirth;
    this._password = password;

    // הגנה על gender
    this._gender = typeof gender === 'string' ? gender.trim().toLowerCase() : 'unknown';

    // אם אין תמונה – נטען תמונת ברירת מחדל לפי מגדר
    this._profilePicture = profilePicture && profilePicture.trim() !== ''
      ? this.formatProfilePicture(profilePicture)
      : this.getDefaultProfilePicture();
  }

  public getId(): string {
    return this._id;
  }

  public getUsername(): string {
    return this._username;
  }

  public getEmail(): string {
    return this._email;
  }

  public getFirstName(): string {
    return this._firstName;
  }

  public getLastName(): string {
    return this._lastName;
  }

  public getRole(): string {
    return this._role;
  }

  public getDateOfBirth(): Date {
    return this._dateOfBirth;
  }

  public getPassword(): string {
    return this._password;
  }

  public getGender(): string {
    return this._gender;
  }

  public getProfilePicture(): string {
    return this._profilePicture || this.getDefaultProfilePicture();
  }

  public setProfilePicture(url: string | null): void {
    this._profilePicture = url && url.trim() !== ''
      ? this.formatProfilePicture(url)
      : this.getDefaultProfilePicture();
  }

  private formatProfilePicture(imagePath: string | null): string {
    return imagePath && (imagePath.startsWith('http') || imagePath.startsWith('assets'))
      ? imagePath
      : 'assets/profile/unknown.jpeg';
  }

  private getDefaultProfilePicture(): string {
    switch (this._gender) {
      case 'male':
        return 'assets/profile/men.jpg';
      case 'female':
        return 'assets/profile/female.jpeg';
      default:
        return 'assets/profile/unknown.jpeg';
    }
  }
}
