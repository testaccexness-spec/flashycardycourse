"use client";

import { useState } from "react";
import {
  SignIn,
  SignUp,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export function AuthHeader() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);

  return (
    <>
      <header className="flex justify-between items-center p-4 border-b">
        <h1 className="text-xl font-semibold">Flashy Cardy Course</h1>
        <div className="flex items-center gap-4">
          <SignedOut>
            <Button
              variant="ghost"
              onClick={() => setShowSignIn(true)}
            >
              Sign In
            </Button>
            <Button
              onClick={() => setShowSignUp(true)}
            >
              Sign Up
            </Button>
          </SignedOut>
          <SignedIn>
            <UserButton />
          </SignedIn>
        </div>
      </header>

      {/* Sign In Modal */}
      {showSignIn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50" 
            onClick={() => setShowSignIn(false)}
          />
          {/* Modal Content */}
          <div className="relative bg-background rounded-lg shadow-lg border">
            <SignIn
              routing="hash"
              afterSignInUrl="/"
              afterSignUpUrl="/"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSignIn(false)}
              className="absolute top-4 right-4 h-8 w-8 p-0"
              aria-label="Close"
            >
              ✕
            </Button>
          </div>
        </div>
      )}

      {/* Sign Up Modal */}
      {showSignUp && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50" 
            onClick={() => setShowSignUp(false)}
          />
          {/* Modal Content */}
          <div className="relative bg-background rounded-lg shadow-lg border">
            <SignUp
              routing="hash"
              afterSignInUrl="/"
              afterSignUpUrl="/"
            />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowSignUp(false)}
              className="absolute top-4 right-4 h-8 w-8 p-0"
              aria-label="Close"
            >
              ✕
            </Button>
          </div>
        </div>
      )}
    </>
  );
}