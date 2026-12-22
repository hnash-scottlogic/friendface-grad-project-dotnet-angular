namespace GradTraining.FriendFaceAPI.Data;

// Runs several repository calls as one all-or-nothing database transaction.
// Services depend on this interface rather than on FriendFaceContext, so they
// stay free of EF Core and can be unit-tested with a mock.
public interface ITransactionRunner
{
    // Runs work inside a transaction and returns its result. The transaction is
    // committed if work finishes, and rolled back if it throws.
    T RunInTransaction<T>(Func<T> work);
}
