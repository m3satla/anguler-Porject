export class User {
  name: string;
  mail: string;
  password: string;
  firstName: string;
  lastName: string;
  role: string;
  isAdmin: boolean;
  profilePicture?: string;

  constructor(
    name: string,
    mail: string,
    password: string,
    firstName: string = '',
    lastName: string = '',
    role: string = '',
    isAdmin: boolean = false,
    profilePicture?: string
  ) {
    this.name = name;
    this.mail = mail;
    this.password = password;
    this.firstName = firstName;
    this.lastName = lastName;
    this.role = role;
    this.isAdmin = isAdmin;
    this.profilePicture = profilePicture;
  }

  getRole(): string {
    return this.role;
  }

  getIsAdmin(): boolean {
    return this.isAdmin;
  }

  getProfilePicture(): string {
    return this.profilePicture || 'assets/profile/unknown.jpeg';
  }

  setProfilePicture(url: string): void {
    this.profilePicture = url;
  }
  
}


export interface StoredUser {
  user: {
    age: number
    dateOfBirth: string
    email: string
    firstName: string
    gender: string
    id: string
    isAdmin: boolean
    lastName: string
    password: string
    profilePicture: string
    role: string
    username: string
    _id: string
  };  
}
